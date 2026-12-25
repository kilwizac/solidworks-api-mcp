---
type: method
interface: IAnnotation
member: GetArrowHeadSizeAtIndex
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [dimensions]
---

# IAnnotation.GetArrowHeadSizeAtIndex

Gets the arrow head size of the specified leader on this annotation.

## Signature

```csharp
System.Boolean GetArrowHeadSizeAtIndex(System.Int32 Index, ref System.Boolean UseDoc, ref System.Double Length, ref System.Double Width, ref System.Double Height)
```

The help page gives `Height`, `Length`, `UseDoc` and `Width` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Index` (System.Int32): Index of leader on this annotation
- `UseDoc` (System.Boolean):

  TRUE indicates that the document default setting for arrow head size was used, FALSE
  indicates that the Length, Width, and Height values were specified
- `Length` (System.Double): Length of arrow head
- `Width` (System.Double): Width of arrow head
- `Height` (System.Double): Height of arrow head

## Return Value

True if the method succeeds, false if not

## Remarks

The index value is 0-based. Therefore, a valid index value is greater than or equal to 0, but less than the number of leaders on this annotation. Use IAnnotation::GetArrowHeadCount to find the number of leaders on this annotation. If the index value is invalid, SOLIDWORKS returns the arrowhead style as -1, and returns an S_FALSE status (COM interface).

Use IAnnotation::SetArrowHeadSizeAtIndex to set the arrow head size of a specific leader.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IAnnotation.GetArrowHeadStyleAtIndex`
- `IAnnotation.SetArrowHeadStyleAtIndex`
