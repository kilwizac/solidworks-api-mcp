---
type: method
interface: IRevisionTableFeature
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, drawings, features]
---

# IRevisionTableFeature.GetTableAnnotationCount

Gets the number of revision table annotations for this revision table.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Number of revision table annotations

## Remarks

Call this method before calling IRevisionTableFeature::IGetTableAnnotations to get the size of the array for that method.

## Availability

SOLIDWORKS 2004 SP0 and later

## Examples

- [IRevisionTableFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRevisionTableFeature.html)

## See Also

- `IRevisionTableFeature.GetTableAnnotations`
