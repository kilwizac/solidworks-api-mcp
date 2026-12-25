---
type: method
interface: IWeldmentCutListFeature
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions, features]
---

# IWeldmentCutListFeature.GetTableAnnotationCount

Gets the number of weldment cut list annotations for this weldment cut list table.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Number of weldment cut list annotations for this weldment cut list table

## Remarks

Call this method before calling IWeldmentCutListFeature::IGetTableAnnotations to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IWeldmentCutListFeature.GetTableAnnotations`
