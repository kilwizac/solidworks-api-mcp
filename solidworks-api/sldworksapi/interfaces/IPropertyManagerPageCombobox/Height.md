---
type: property
interface: IPropertyManagerPageCombobox
member: Height
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageCombobox.Height

Gets and sets the maximum height of the attached drop-down combo box.

## Signature

```csharp
System.Int16 Height {get; set;}
```

## Return Value

Maximum drop-down height

## Remarks

Only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

The height is in dialog-box units. You can convert these values to screen units (pixels) by using the MapDialogRect function.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IPropertyManagerPageCombobox](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageCombobox.html)
