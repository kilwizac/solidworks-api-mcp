---
type: method
interface: IPropertyManagerPageBitmapButton
member: SetBitmaps
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [ui]
---

# IPropertyManagerPageBitmapButton.SetBitmaps

Obsolete. Superseded by IPropertyManagerPageBitmapButton::SetBitmapsx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Sets the images for this button.

## Signature

```csharp
System.Boolean SetBitmaps(System.Int32 ModuleHandle, System.Int32 BitmapUp, System.Int32 BitmapDown, System.Int32 BitmapDisabled)
```

## Parameters

- `ModuleHandle` (System.Int32): Module handle of the application instance that contains the image resource
- `BitmapUp` (System.Int32): Resource ID of the not-clicked state image resource
- `BitmapDown` (System.Int32): Resource ID of the clicked state image resource
- `BitmapDisabled` (System.Int32): Resource ID of the disabled state image resource

## Return Value

True if successful, false if not

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

The ModuleHandle argument for this method is the handle to the instance (HINSTANCE) of the user DLL, and the resource IDs for the not-clicked, clicked, and disabled states are the image resource integers. The SOLIDWORKS Design application loads the images from the user DLL and uses them on this bitmap button control.

You must call this method after calling either of the following methods to create the button control:
- IPropertyManagerPage2::AddControl or IPropertyManagerPage2::IAddControl
- IPropertyManagerPageGroup::AddControl or IPropertyManagerPageGroup::IAddControl

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
