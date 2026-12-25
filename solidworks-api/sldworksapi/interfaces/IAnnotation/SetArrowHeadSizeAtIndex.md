---
type: method
interface: IAnnotation
member: SetArrowHeadSizeAtIndex
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [dimensions]
---

# IAnnotation.SetArrowHeadSizeAtIndex

Sets the size of the arrow head of the specified leader on this annotation.

## Signature

```csharp
System.Boolean SetArrowHeadSizeAtIndex(System.Int32 Index, System.Boolean UseDoc, System.Double Length, System.Double Width, System.Double Height)
```

## Parameters

- `Index` (System.Int32): 0-based index of leader on this annotation
- `UseDoc` (System.Boolean): True to use the document default setting for arrow head size, false to use the specified Length, Width, and Height values
- `Length` (System.Double): Length of leader on this annotation
- `Width` (System.Double): Width of leader on this annotation
- `Height` (System.Double): Height of leader on this annotation

## Remarks

Use IAnnotation::GetArrowHeadSizeAtIndex to get the arrow head size of a specific leader.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IAnnotation.GetArrowHeadCount`
- `IAnnotation.GetArrowHeadStyleAtIndex`
- `IAnnotation.SetArrowHeadStyleAtIndex`
