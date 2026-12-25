---
type: method
interface: IAnnotation
member: GetArrowHeadCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [dimensions]
---

# IAnnotation.GetArrowHeadCount

Gets the number of arrowheads on this symbol.

## Signature

```csharp
System.Int32 GetArrowHeadCount()
```

## Return Value

Number of arrowheads on this annotation

## Remarks

This method works with traditional leaders on annotations and multijog leaders.

Call this method before calling IAnnotation::GetArrowHeadSizeAtIndex to specify the annotation for which to get the arrow head size.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IAnnotation.SetArrowHeadSizeAtIndex`
- `IAnnotation.GetArrowHeadStyleAtIndex`
- `IAnnotation.SetArrowHeadStyleAtIndex`
