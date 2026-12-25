---
type: method
interface: ISketchPath
member: GetSketchSegmentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [sketches]
---

# ISketchPath.GetSketchSegmentCount

Gets the number of sketch segments in this sketch path.

## Signature

```csharp
System.Int32 GetSketchSegmentCount()
```

## Return Value

Number of sketch segments

## Remarks

Call this method before calling ISketch::IGetSketchSegments to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## Examples

See the ISketchPath examples.

## See Also

- `ISketchPath.GetSketchSegments`
