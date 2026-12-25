---
type: method
interface: IPropertyManagerPageGroup
member: IAddControl
returns: PropertyManagerPageControl
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPageGroup.IAddControl

Obsolete. Superseded by IPropertyManagerPageGroup::AddControl2.

## Signature

```csharp
PropertyManagerPageControl IAddControl(System.Int32 ID, System.Int16 ControlType, System.String Caption, System.Int16 LeftAlign, System.Int32 Options, System.String Tip)
```

## Parameters

- `ID` (System.Int32): Resource ID of the control
- `ControlType` (System.Int16): Type of control as defined in swPropertyManagerPageControlType_e
- `Caption` (System.String): Caption of the control
- `LeftAlign` (System.Int16): Left align property of this control as defined in swPropertyManagerPageControlLeftAlign_e
- `Options` (System.Int32): Options as defined in swAddControlOptions_e
- `Tip` (System.String): ToolTip text for the control

## Return Value

Newly created control for this PropertyManager page group box

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

When you specify swControlOptions_SmallGapAbove for the Options parameter, gap is used between a new control and the previous control that is smaller than the typical gap.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPropertyManagerPageGroup.AddControl`
