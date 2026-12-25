---
type: method
interface: IModelDoc2
member: IsExploded
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IsExploded

Obsolete. Superseded by IModelDocExtension::IsExploded.

## Signature

```csharp
System.Boolean IsExploded()
```

## Return Value

True if the model is currently exploded, false if the model is collapsed

## Remarks

To take advantage of the explode mechanism, see IAssemblyDoc::ShowExploded2, IAssemblyDoc::CreateExplodedView, IAssemblyDoc::GetExplodedViewNames, IAssemblyDoc::IGetExplodedViewNames, IAssemblyDoc::GetExplodedViewCount, IAssemblyDoc::AutoExplode, IAssemblyDoc::ViewExplodeAssembly, IAssemblyDoc::ViewCollapseAssembly, IView::ShowExploded, and IView::IsExploded.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
