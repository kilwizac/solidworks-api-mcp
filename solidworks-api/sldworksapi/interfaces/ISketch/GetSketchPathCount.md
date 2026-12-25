---
type: method
interface: ISketch
member: GetSketchPathCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketch.GetSketchPathCount

Gets the number of sketch paths in this sketch.

## Signature

```csharp
System.Int32 GetSketchPathCount()
```

## Return Value

Number of sketch paths

## Remarks

Call this method before calling ISketch::IGetSketchPaths to get the sketch paths in this sketch.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketch.GetSketchPaths`
- `ISketchPath`
