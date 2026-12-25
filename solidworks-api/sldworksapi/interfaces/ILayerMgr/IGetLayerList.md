---
type: method
interface: ILayerMgr
member: IGetLayerList
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.IGetLayerList

Gets a list of layers in this drawing document.

## Signature

```csharp
System.String IGetLayerList()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of strings containing the name of each ILayer object in this ILayerMgr object

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This is a 0-based array (first element is at position 0).

Call ILayerMgr::GetCount to determine the size of the array.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ILayerMgr.GetLayerList`
