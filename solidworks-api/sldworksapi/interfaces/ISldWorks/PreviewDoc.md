---
type: method
interface: ISldWorks
member: PreviewDoc
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.PreviewDoc

Obsolete. Superseded by ISldWorks::PreviewDocx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Displays a preview of a document to the specified window.

## Signature

```csharp
System.Boolean PreviewDoc(ref System.Int32 HWnd, System.String FullName)
```

## Parameters

- `HWnd` (System.Int32): Window handle where you want the preview bitmap to display; this pointer is not valid across processes; therefore, this method only works if your application is implemented as a DLL
- `FullName` (System.String): Full path name of document to preview

## Return Value

True if successful, false if not

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

The bitmap is stored with the fixed size shown with the interactive SOLIDWORKS preview option. If your window is a different size, then the image is scaled appropriately. If scaling is needed, then shaded images may not be as crisp as the original.

This method works well in the WM_PAINT Windows Message handler. If used in WM_ONINITDIALOG the dialog only displays the preview for a brief moment. The reason is that the dialog should be initialized completely before calling SldWorks::PreviewDoc.

C++ programmers can also access this bitmap image from outside SOLIDWORKS. The bitmap was written with CArchive::Write() and is found in the Preview node in SOLIDWORKS part, assembly and drawing files. The format of the Preview node is as follows: DWORD (data size) followed by continues chunk of memory of that size (data). The data being read can be cast to LPBITMAPINFO, which has all of the information required to display the bitmap. You may want to use StretchDIBits() when displaying your image of the bitmap.

## See Also

- `ISldWorks.OpenDoc6`
- `ISldWorks.GetPreviewBitmap`
