---
type: method
interface: IPropertyManagerPageBitmapButton
member: SetBitmapsx64
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP4
categories: [ui]
---

# IPropertyManagerPageBitmapButton.SetBitmapsx64

Sets the images for this button in 64-bit applications.

## Signature

```csharp
System.Boolean SetBitmapsx64(System.Int64 ModuleHandle, System.Int32 BitmapUp, System.Int32 BitmapDown, System.Int32 BitmapDisabled)
```

## Parameters

- `ModuleHandle` (System.Int64): Module handle of the application instance that contains the image resource
- `BitmapUp` (System.Int32): Resource ID of the not-clicked state image resource
- `BitmapDown` (System.Int32): Resource ID of the clicked state image resource
- `BitmapDisabled` (System.Int32): Resource ID of the disabled state image resource

## Return Value

True if successful, false if not

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

The ModuleHandle argument for this method is the handle to the instance (HINSTANCE) of the user DLL, and the resource IDs for the not-clicked, clicked, and disabled states are the image resource integers. The SOLIDWORKS Design application loads the images from the user DLL and uses them on this bitmap button control.

You must call this method after calling either of the following methods to create the bitmap button control:
- IPropertyManagerPage2::AddControl or IPropertyManagerPage2::IAddControl
- IPropertyManagerPageGroup::AddControl or IPropertyManagerPageGroup::IAddControl

## Availability

SOLIDWORKS 2010 SP4, Revision Number 18.4

## See Also

- `IPropertyManagerPageBitmapButton.SetBitmaps`
