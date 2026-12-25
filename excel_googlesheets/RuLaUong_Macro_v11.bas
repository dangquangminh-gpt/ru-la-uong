Attribute VB_Name = "RuLaUong"
Option Explicit
' PHIEN BAN v11
' RU LA UONG - Macro cho Excel: Chot dat nuoc + tu xoa du lieu khi sang tuan moi + an/hien dong thanh vien
' Thu tu sheet: 1 Dat nuoc, 2 Thanh toan, 3 Danh muc, 4 _ds (an). Khong doi thu tu.
' Excel dung gio may tinh: hay dat may tinh o mui gio Viet Nam (UTC+7).
Private Const M0 As Long = 13, NM As Long = 30

Public Sub ChotDatNuoc()
    Dim ws As Worksheet, dm As Worksheet, ds As Worksheet
    Dim hd As Long, c0 As Long, r As Long, k As Long, thr As Long, prior As Double, msg As String, noText As String
    Set ws = ThisWorkbook.Worksheets(1): Set dm = ThisWorkbook.Worksheets(3): Set ds = ThisWorkbook.Worksheets(4)
    Application.Calculate
    hd = ds.Range("B3").Value
    If hd > 5 Then
    msg = ""
    msg = msg & "H" & ChrW(244) & "m nay kh" & ChrW(244) & "ng ph" & ChrW(7843) & "i ng" & ChrW(224) & "y " & ChrW(273)
    msg = msg & ChrW(7863) & "t n" & ChrW(432) & ChrW(7899) & "c (Th" & ChrW(7913) & " 2 - Th" & ChrW(7913) & " 6)."
        MsgBox msg, vbInformation: Exit Sub
    End If
    c0 = 2 + 4 * (hd - 1)
    If CStr(ws.Cells(11, c0).Value) <> "" Then
    msg = ""
    msg = msg & "H" & ChrW(244) & "m nay " & ChrW(273) & ChrW(227) & " ch" & ChrW(7889) & "t " & ChrW(273) & ChrW(7863)
    msg = msg & "t n" & ChrW(432) & ChrW(7899) & "c r" & ChrW(7891) & "i."
        MsgBox msg, vbInformation: Exit Sub
    End If
    If CStr(ws.Cells(7, c0).Value) = "" Then
    msg = ""
    msg = msg & "Ch" & ChrW(432) & "a ch" & ChrW(7885) & "n Ng" & ChrW(432) & ChrW(7901) & "i l" & ChrW(7845) & "y n"
    msg = msg & ChrW(432) & ChrW(7899) & "c 1 (b" & ChrW(7855) & "t bu" & ChrW(7897) & "c). H" & ChrW(227) & "y ch" & ChrW(7885)
    msg = msg & "n tr" & ChrW(432) & ChrW(7899) & "c khi ch" & ChrW(7889) & "t."
        MsgBox msg, vbExclamation: Exit Sub
    End If
    thr = dm.Range("J6").Value
    noText = CStr(dm.Range("F5").Value)
    For r = M0 To M0 + NM - 1
        If CStr(ws.Cells(r, 1).Value) <> "" And CStr(ws.Cells(r, c0).Value) = "" Then
            prior = 0
            For k = 0 To hd - 2: prior = prior + Val(ws.Cells(r, 34 + k).Value): Next k
            If prior < thr Then ws.Cells(r, c0).Value = noText
        End If
    Next r
    ws.Cells(11, c0).Value = Format(ds.Range("B1").Value, "hh:nn dd/mm")
    Application.Calculate
    msg = ""
    msg = msg & "Ch" & ChrW(250) & "c m" & ChrW(7885) & "i ng" & ChrW(432) & ChrW(7901) & "i ngon mi" & ChrW(7879) & "ng!"
    MsgBox msg, vbInformation
End Sub

Private Sub XoaDuLieu()
    Dim ws As Worksheet, d As Long, c As Long
    Set ws = ThisWorkbook.Worksheets(1)
    For d = 0 To 4
        c = 2 + 4 * d
        ws.Range(ws.Cells(M0, c), ws.Cells(M0 + NM - 1, c + 1)).ClearContents
        ws.Range(ws.Cells(7, c), ws.Cells(8, c + 3)).ClearContents
        ws.Cells(7, c).Formula = "='_ds'!$B$5"
        ws.Range(ws.Cells(11, c), ws.Cells(11, c + 3)).ClearContents
    Next d
    ws.Range(ws.Cells(M0, 27), ws.Cells(M0 + NM - 1, 27)).ClearContents
End Sub

' An/hien dong thanh vien theo o ten o sheet Danh muc (chay lai sau khi them thanh vien)
Public Sub CapNhatDongThanhVien()
    Dim ws As Worksheet, dm As Worksheet, i As Long
    Set ws = ThisWorkbook.Worksheets(1): Set dm = ThisWorkbook.Worksheets(3)
    For i = 0 To NM - 1
        ws.Rows(M0 + i).Hidden = (Trim(CStr(dm.Cells(5 + i, 2).Value)) = "")
    Next i
End Sub

' Tu dong chay khi mo file: neu da sang tuan moi thi xoa du lieu cu
Public Sub KiemTraTuan()
    Dim ds As Worksheet, cur As String, stamp As String
    Set ds = ThisWorkbook.Worksheets(4)
    Application.Calculate
    cur = Format(ds.Range("B2").Value, "yyyy-mm-dd")
    stamp = CStr(ds.Range("B4").Value)
    If stamp = cur Then Exit Sub
    If stamp <> "" Then XoaDuLieu
    ds.Range("B4").NumberFormat = "@"
    ds.Range("B4").Value = cur
End Sub

Public Sub Auto_Open()
    KiemTraTuan
    CapNhatDongThanhVien
End Sub

' Chay 1 lan de tao nut CHOT DAT NUOC o vung V1:AA3 cua sheet Dat nuoc
Public Sub CaiDatNut()
    Dim ws As Worksheet, b As Object, rng As Range, cap As String
    Set ws = ThisWorkbook.Worksheets(1)
    On Error Resume Next: ws.Buttons.Delete: On Error GoTo 0
    ws.Range("V1").ClearContents
    Set rng = ws.Range("V1:AA3")
    Set b = ws.Buttons.Add(rng.Left + 4, rng.Top + 4, rng.Width - 8, rng.Height - 8)
    cap = ""
    cap = cap & "CH" & ChrW(7888) & "T " & ChrW(272) & ChrW(7862) & "T N" & ChrW(431) & ChrW(7898) & "C"
    b.Caption = cap: b.OnAction = "ChotDatNuoc": b.Font.Bold = True: b.Font.Size = 16
End Sub
