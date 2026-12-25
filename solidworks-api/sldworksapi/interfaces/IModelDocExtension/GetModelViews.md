---
type: method
interface: IModelDocExtension
member: GetModelViews
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.GetModelViews

Gets the model views in this document.

## Signature

```csharp
System.Object GetModelViews()
```

## Return Value

Array of model views (see Remarks)

## Remarks

The model views are set using either SOLIDWORKS menu > Window > Viewport or IModelViewManager::ViewportDisplay.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)
- [Get Scale Factor of Each Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CSharp.htm)
- [Get Scale Factor of Each Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VBNET.htm)
- [Get Scale Factor of Each Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VB.htm)

## See Also

- `IModelDocExtension.IGetModelViews`
- `IModelDocExtension.GetModelViewCount`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelView.GetNext`
- `IModelView.IGetNext`
