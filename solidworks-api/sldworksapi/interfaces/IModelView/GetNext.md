---
type: method
interface: IModelView
member: GetNext
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [ui]
---

# IModelView.GetNext

Gets the next model view after this model view.

## Signature

```csharp
System.Object GetNext()
```

## Return Value

Next model view or Nothing or null if no more model views exist

## Remarks

You can traverse through the model views in a document by using this method. When this method returns Nothing or null, you have reached the end of the list.

See IModelDoc2::EnumModelViews for a method for traversing the model views on a document.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## Examples

- [Get Names of Components, Window Handles, and DIBSECTIONs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VBNET.htm)

## See Also

- `IEnumModelViews.Next`
- `IModelDoc2.ActiveView`
- `IModelDoc2.IActiveView`
- `IModelDoc2.IGetFirstModelView`
- `IModelDoc2.GetFirstModelView`
- `IModelView.IGetNext`
