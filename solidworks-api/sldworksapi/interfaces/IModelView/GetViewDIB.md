---
type: method
interface: IModelView
member: GetViewDIB
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [ui]
---

# IModelView.GetViewDIB

Obsolete. Superseded by IModelView::GetViewDIBx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Gets an image of the document as it looks in Normal view or in the print preview.

## Signature

```csharp
System.Int32 GetViewDIB()
```

## Return Value

Pointer to DIBSECTION for image

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

The image type and resolution can be controlled interactively under TIFF export options.

If TIFF export is set to screen, then the output from this method is based on the current screen resolution. If it's set to print, then the output is based on the DPI specified in the TIFF options dialog.

The memory for the image bits (DIBSECTION.dsBm.bmBits) and this structure are allocated by the SOLIDWORKS Design application and must be deleted by the caller. For more information, see the description of Bitmap structures and DIBSECTION in Microsoft Help.
