---
type: property
interface: ISectionViewData
member: ExcludeSelectedItems
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents, selections, ui]
readonly: false
---

# ISectionViewData.ExcludeSelectedItems

Gets or sets whether to exclude or include the specific bodies in the multibody part or specific components in the assembly in selective sectioning in this section view.

## Signature

```csharp
System.Boolean ExcludeSelectedItems {get; set;}
```

## Return Value

True to exclude specific bodies in the multibody part or specific components in the assembly in selective sectioning, false to include only the specific bodies in the part or the specific components in the assembly in selective sectioning (see Remarks)

## Remarks

Before calling this property, call ISectionViewData::SelectiveSectioningList to specify the bodies in the multibody part or the components in the assembly to exclude or include in selective sectioning.

ISectionViewData::ExcludeSelectedItems is only available if ISectionViewData::SelectiveSection is true.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Selectively and Transparently Section a Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_CSharp.htm)
- [Selectively and Transparently Section a Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VBNET.htm)
- [Selectively and Transparently Section a Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VB.htm)
