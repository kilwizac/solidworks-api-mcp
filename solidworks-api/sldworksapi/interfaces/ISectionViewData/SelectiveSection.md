---
type: property
interface: ISectionViewData
member: SelectiveSection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents, selections, ui]
readonly: false
---

# ISectionViewData.SelectiveSection

Gets or sets whether selective sectioning is enabled in this section view.

## Signature

```csharp
System.Boolean SelectiveSection {get; set;}
```

## Return Value

True if selective sectioning is enabled, false if not (see Remarks)

## Remarks

| If this property is... | Then... |
|---|---|
| True | You can specify which bodies in the multibody part or which components in the assembly to selectively section. Call: ISectionViewData::SelectiveSectioningList to specify the bodies or components to selectively section. ISectionViewData::ExcludeSelectedItems to specify the bodies or components to exclude or include in selective sectioning. |
| False | All bodies in the multibody part and all components in the assembly are sectioned. |

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Selectively and Transparently Section a Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_CSharp.htm)
- [Selectively and Transparently Section a Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VBNET.htm)
- [Selectively and Transparently Section a Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VB.htm)

## See Also

- `ISectionViewData.TransparentSection`
