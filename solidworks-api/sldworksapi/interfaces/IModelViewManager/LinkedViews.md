---
type: property
interface: IModelViewManager
member: LinkedViews
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# IModelViewManager.LinkedViews

Gets or sets whether linking of viewports is enabled in this document.

## Signature

```csharp
System.Boolean LinkedViews {get; set;}
```

## Return Value

True if linking of viewports is enabled in this document, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Set Viewports (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Viewports_Example_VBNET.htm)
- [Set Viewports (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Viewports_Example_VB.htm)
- [Set Viewports (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Viewports_Example_CSharp.htm)

## See Also

- `IModelView.Linked`
- `IModelViewManager.ViewportDisplay`
