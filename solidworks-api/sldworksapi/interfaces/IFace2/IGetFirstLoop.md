---
type: method
interface: IFace2
member: IGetFirstLoop
returns: Loop2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetFirstLoop

Gets the first loop in this face, which is not necessarily the outer loop.

## Signature

```csharp
Loop2 IGetFirstLoop()
```

## Return Value

Pointer to the first loop

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetFirstLoop`
- `IFace2.GetLoopCount`
- `ILoop2.GetNext`
- `ILoop2.IGetNext`
