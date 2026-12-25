---
type: method
interface: ISectionViewData
member: GetDynamicCenterTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2015 SP2
categories: [documents, ui]
---

# ISectionViewData.GetDynamicCenterTransform

Gets the translation between the center of the model and the plane in the specified section in this section view.

## Signature

```csharp
MathTransform GetDynamicCenterTransform(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Section (see Remarks)

## Return Value

Translation between the center of the model and the plane in the section specified for Index

## Remarks

This method is only valid for section views having more than one section. Specify:
- 1 for Section 1
- 2 for Section 2
- 3 for Section 3

If the section view contains only one section and you specify 1 for Index, then this method returns Nothing or null.

## Availability

SOLIDWORKS 2015 SP2, Revision Number 23.2

## Examples

- [Get Section View Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_CSharp.htm)
- [Get Section View Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VBNET.htm)
- [Get Section View Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VB.htm)
