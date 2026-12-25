---
type: method
interface: IPropertyManagerPageGroup
member: AddControl2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP1
categories: [ui]
---

# IPropertyManagerPageGroup.AddControl2

Adds a control to this PropertyManager page group box.

## Signature

```csharp
System.Object AddControl2(System.Int32 ID, System.Int16 ControlType, System.String Caption, System.Int16 LeftAlign, System.Int32 Options, System.String Tip)
```

## Parameters

- `ID` (System.Int32): Resource ID of the control
- `ControlType` (System.Int16): Type of control as defined in swPropertyManagerPageControlType_e
- `Caption` (System.String): Caption of the control
- `LeftAlign` (System.Int16): Left alignment of this control as defined in swPropertyManagerPageControlLeftAlign_e
- `Options` (System.Int32): Options as defined in swAddControlOptions_e (see Remarks)
- `Tip` (System.String): ToolTip text for the control

## Return Value

Newly created control for this PropertyManager page group box

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

When you specify swAddControlOptions_e.swControlOptions_SmallGapAbove for the Options parameter, the gap created between a new control and the previous control is smaller than the typical gap. Also, the control is hidden unless you specify swAddControlOptions_e.swControlOptions_Visible for the Options parameter. In the previous versions of this method, IPropertyManagerPageGroup::AddControl and IPropertyManagerGroup::IAddControl, the control was visible regardless if the Options parameter was set or not set to swAddControlOptions_e.swControlOptions_Visible.

## Availability

SOLIDWORKS 2014 SP1 and later

## Examples

- [IPropertyManagerPageGroup](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageGroup.html)
- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)
