---
type: property
interface: ISectionViewData
member: TransparencyValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.TransparencyValue

Gets or sets the level of transparency for the specified transparently sectioned bodies in the multibody part or the specified transparently sectioned components in the assembly in this section view.

## Signature

```csharp
System.Double TransparencyValue {get; set;}
```

## Return Value

0.01 (least transparent) to 1.0 (most transparent)

## Remarks

To specify the sectioned bodies in the multibody part or the sectioned components in the assembly to transparently section, call ISectionViewData::TransparencyList and ISectionViewData::SectionTransparentItemsTransparent.

This property is only available if ISectionViewData::ZonalSection and ISectionViewData::TransparentSection are true.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Selectively and Transparently Section a Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_CSharp.htm)
- [Selectively and Transparently Section a Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VBNET.htm)
- [Selectively and Transparently Section a Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VB.htm)
