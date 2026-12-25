---
type: method
interface: IAssemblyDoc
member: GetExplodedViewNames
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2013 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetExplodedViewNames

Obsolete. Superseded by IAssemblyDoc::GetExplodedViewNames2.

## Signature

```csharp
System.Object GetExplodedViewNames()
```

## Return Value

Array of strings of the names of the exploded views in the active configuration

## Remarks

To take advantage of the explode mechanism, see IAssemblyDoc::CreateExplodedView, IAssemblyDoc::IGetExplodedViewNames, IAssemblyDoc::GetExplodedViewCount, IAssemblyDoc::AutoExplode, IAssemblyDoc::ShowExploded2, IAssemblyDoc::ViewExplodeAssembly, IAssemblyDoc::ViewCollapseAssembly, IView::ShowExploded, IView::IsExploded, and IModelDoc2::IsExploded.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Create Exploded Views of an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_VB.htm)
- [Create Exploded Views of an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_VBNET.htm)
- [Create Exploded Views of an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Exploded_Views_Example_CSharp.htm)
