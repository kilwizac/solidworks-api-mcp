---
type: method
interface: IPropertyManagerPageNumberbox
member: SetRange
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPageNumberbox.SetRange

Obsolete. Superseded by PropertyManagerPageNumberbox::SetRange2.

## Signature

```csharp
void SetRange(System.Int32 Units, System.Double Minimum, System.Double Maximum, System.Double Increment, System.Boolean Inclusive)
```

## Parameters

- `Units` (System.Int32): Number box units as defined in swNumberboxUnitType_e
- `Minimum` (System.Double): Number box minimum value
- `Maximum` (System.Double): Number box maximum value
- `Increment` (System.Double): Number box increment
- `Inclusive` (System.Boolean): True sets the range as inclusive, false sets it as exclusive

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IProperytManagerPage2::Close.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)
