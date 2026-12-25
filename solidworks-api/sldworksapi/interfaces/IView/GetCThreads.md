---
type: method
interface: IView
member: GetCThreads
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetCThreads

Gets all of the cosmetic threads on this drawing view.

## Signature

```csharp
System.Object GetCThreads()
```

## Return Value

Array of cosmetic threads

## Remarks

Use this method to obtain the array of cosmetic threads all at once instead of calling IView::GetFirstCThread and then repeatedly calling ICThread::GetNext to obtain the remaining cosmetic threads on the drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetCThreadCount`
- `IView.IGetCThreads`
- `IModelDocExtension.HasLegacyCThreads`
