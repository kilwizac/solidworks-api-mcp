---
type: property
interface: IPropertyManagerPageBitmapButton
member: Checked
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageBitmapButton.Checked

Gets or sets the state of the bitmap button.

## Signature

```csharp
System.Boolean Checked {get; set;}
```

## Return Value

True if bitmap button is clicked, false if not

## Remarks

This property is only meaningful and used by the SOLIDWORKS Design application when the bitmap button control is of type swControlType_CheckableBitmapButton.

You can create a bitmap button control using either of these methods:
- IPropertyManagerPage2::AddControl or IPropertyManagerPage2::IAddControl
- IPropertyManagerPageGroup::AddControl or IPropertyManagerPageGroup::IAddControl

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IPropertyManagerPageBitmapButton.IsCheckable`
