---
type: property
interface: IView
member: ReferencedDocument
returns: ModelDoc2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings, ui]
readonly: true
---

# IView.ReferencedDocument

Gets the document referenced by this drawing view.

## Signature

```csharp
ModelDoc2 ReferencedDocument {get;}
```

## Return Value

Model document

## Remarks

Because section views do not have referenced documents, this method returns an empty string for this type of view. Instead, use IView::GetBaseView or IView::IGetBaseView to get the parent view of a section, and then get its referenced document from that view.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Document Referenced by Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Document_Referenced_by_Drawing_View_Example_VB.htm)
- [Set Body for View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Body_for_View_Example_CSharp.htm)
- [Set Body for View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Body_for_View_Example_VBNET.htm)
- [Set Body for View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Body_for_View_Example_VB.htm)

## See Also

- `IView.ReferencedConfiguration`
- `IView.GetReferencedModelName`
- `IView.ReferencedConfigurationID`
