---
type: method
interface: IPropertyManagerPage2
member: IAddControl
returns: PropertyManagerPageControl
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPage2.IAddControl

Obsolete. Superseded by IPropertyManagerPage2::AddControl2.

## Signature

```csharp
PropertyManagerPageControl IAddControl(System.Int32 ID, System.Int16 ControlType, System.String Caption, System.Int16 LeftAlign, System.Int32 Options, System.String Tip)
```

## Parameters

- `ID` (System.Int32): Resource ID of this control; API passes this user-defined value back to the add-in through the IPropertyManagerPage2Handler8 interface
- `ControlType` (System.Int16): Type of control as defined in swPropertyManagerPageControlType_e
- `Caption` (System.String): Caption of this control
- `LeftAlign` (System.Int16): Left-align property of this control as defined in swPropertyManagerPageControlLeftAlign_e
- `Options` (System.Int32): Options as defined in swAddControlOptions_e
- `Tip` (System.String): ToolTip for this control

## Return Value

Newly created PropertyManage page control

## Remarks

You can only use this method to set properties on the PropertyManager before the page is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

To follow the SOLIDWORKS standards when designing a new PropertyManager page, it is a good idea to use IPropertyManagerPage2::AddGroupBox or IPropertyManagerPage2::IAddGroupBox and IPropertyManagerPageGroup::AddControl or IPropertyManagerPageGroup::IAddControl to add controls for the page inside group boxes.

When you specify swControlOptions_SmallGapAbove for the Options parameter, a gap, smaller than the typical gap, is used between a new control and the previous control.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Set Up PropertyManager Page Slider Control (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Up_PropertyManager_Page_Slider_Control_Example_CPlusPlus_COM.htm)
