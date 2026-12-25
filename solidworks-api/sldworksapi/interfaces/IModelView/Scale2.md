---
type: property
interface: IModelView
member: Scale2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [ui]
readonly: false
---

# IModelView.Scale2

Gets and sets the model view scale factor.

## Signature

```csharp
System.Double Scale2 {get; set;}
```

## Return Value

Scale factor

## Remarks

If you want to zoom in by a factor of 2, then you should get the current scale using this method, multiply the return value by 2, and then pass that value back into this method, which will increase the model view scale.

Using data returned from this property along with information from IModelView::Orientation3 and IModelView::Translation3 should be multiplied in this order: orientation > scale > transform.

To map your coordinates from 3D space to the screen, use IModelView::Transform.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)
- [Get Scale Factor of Each Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CSharp.htm)
- [Get Scale Factor of Each Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VBNET.htm)
- [Get Scale Factor of Each Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_VB.htm)

## See Also

- `IModelView.GetEyePoint`
- `IModelView.GetIsoPlaneDistance`
- `IModelView.GetViewPlaneDistance`
- `IModelView.IGetEyePoint`
- `IModelView.ISetEyePoint`
- `IModelView.SetEyePoint`
