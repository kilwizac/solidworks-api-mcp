---
type: method
interface: ILayerMgr
member: GetLayerList
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.GetLayerList

Gets a list of layers in this drawing document.

## Signature

```csharp
System.Object GetLayerList()
```

## Return Value

Array of strings containing the name of each ILayer object in this ILayerMgr object

## Remarks

This is a 0-based array (first element is at position 0).

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Layers (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_CSharp.htm)
- [Get Layers (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VBNET.htm)
- [Get Layers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VB.htm)

## See Also

- `ILayerMgr.IGetLayerList`
