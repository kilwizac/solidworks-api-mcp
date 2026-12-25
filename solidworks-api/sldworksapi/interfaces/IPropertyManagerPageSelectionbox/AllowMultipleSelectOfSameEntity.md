---
type: property
interface: IPropertyManagerPageSelectionbox
member: AllowMultipleSelectOfSameEntity
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageSelectionbox.AllowMultipleSelectOfSameEntity

Gets or sets whether the same entity can be selected multiple times in this selection box.

## Signature

```csharp
System.Boolean AllowMultipleSelectOfSameEntity {get; set;}
```

## Return Value

True if the same entity can be selected multiple times in this selection box, false if not

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
