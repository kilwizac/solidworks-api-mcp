---
type: method
interface: IModelDocExtension
member: GetModelViewCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.GetModelViewCount

Gets the number of model views in this document.

## Signature

```csharp
System.Int32 GetModelViewCount()
```

## Return Value

Number of model views (see Remarks)

## Remarks

Call this method before calling IModelDocExtension::IGetModelViews to determine the size of the array for that method.

This method returns the number of model views set using either SOLIDWORKS menu > Window > Viewport or IModelViewManager::ViewportDisplay.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)
- [Get Scale Factor of Each Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CSharp.htm)
- [Get Scale Factor of Each Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VBNET.htm)
- [Get Scale Factor of Each Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VB.htm)

## See Also

- `IModelDocExtension.GetModelViews`
- `IModelDoc2.GetFirstModelView`
- `IModelDoc2.IGetFirstModelView`
- `IModelView.GetNext`
- `IModelView.IGetNext`
