---
type: method
interface: ILayerMgr
member: GetCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.GetCount

Gets the number of layers in this drawing document.

## Signature

```csharp
System.Int32 GetCount()
```

## Return Value

Number of layers

## Remarks

Call this method before calling ILayerMgr::IGetLayerList to determine the size of the array.

## Availability

SOLIDWORKS 99, datecode 1999207
