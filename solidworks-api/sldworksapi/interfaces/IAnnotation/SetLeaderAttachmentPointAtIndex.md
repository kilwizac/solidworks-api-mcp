---
type: method
interface: IAnnotation
member: SetLeaderAttachmentPointAtIndex
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP2
categories: [dimensions]
---

# IAnnotation.SetLeaderAttachmentPointAtIndex

Sets the specified attachment point of a leader for an annotation with the specified index.

## Signature

```csharp
System.Boolean SetLeaderAttachmentPointAtIndex(System.Int32 Index, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Index` (System.Int32): Index of annotation (see Remarks)
- `X` (System.Double): x-coordinate of attachment point
- `Y` (System.Double): y-coordinate of attachment point
- `Z` (System.Double): z-coordinate of attachment point

## Return Value

True if leader attached successfully, false if not

## Remarks

The annotation must be of a type that supports leaders. Only notes, GTols, surface finish symbols, weld symbols, datum target symbols, and block instances support leaders of any kind.

## Availability

SOLIDWORKS 2018 SP02, Revision Number 26.2

## Examples

- [Example on the help page of IAnnotation.SetLeaderAttachmentPointAtIndex](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~SetLeaderAttachmentPointAtIndex.html)

## See Also

- `IAnnotation.SetLeader3`
- `IAnnotation.GetLeaderPointsAtIndex`
- `IAnnotation.GetLeaderCount`
