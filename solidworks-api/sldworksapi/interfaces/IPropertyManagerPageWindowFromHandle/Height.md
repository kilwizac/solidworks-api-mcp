---
type: property
interface: IPropertyManagerPageWindowFromHandle
member: Height
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageWindowFromHandle.Height

Gets or sets the height of this .NET control.

## Signature

```csharp
System.Int32 Height {get; set;}
```

## Return Value

Height of the control

## Remarks

This property only applies to some .NET controls.

The height is in dialog-box units. You can convert these values to screen units (pixels) by using the Windows MapDialogRect function.

## Availability

SOLIDWORKS 2010 SP0 and later

## Examples

- [IPropertyManagerPageWindowFromHandle](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageWindowFromHandle.html)
