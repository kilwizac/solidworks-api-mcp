---
type: property
interface: IModelDoc2
member: IActiveView
returns: ModelView
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
readonly: true
---

# IModelDoc2.IActiveView

Gets the current active model view in read-only mode.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
ModelView IActiveView {get;}
```

## Return Value

Current active model view in this document

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Dynamic View Rotation (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Dynamic_View_Rotation_Example_CPlusPlus_COM.htm)

## See Also

- `IModelDoc2.ActiveView`
- `IModelDoc2.EnumModelViews`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelView.GetNext`
- `IModelView.IGetNext`
