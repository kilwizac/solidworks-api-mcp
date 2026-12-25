---
type: method
interface: IRevisionTableAnnotation
member: GetAllCustomPropertiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetAllCustomPropertiesCount

Gets the number of items in the list of available custom properties that can be used for a custom properties column in this revision table annotation.

## Signature

```csharp
System.Int32 GetAllCustomPropertiesCount()
```

## Return Value

Number of available custom properties

## Remarks

Call this method before calling IRevisionTableAnnotation::IGetAllCustomProperties to get the value of Count.

The list of available custom properties includes all of the items in the revision table, which includes items from the file summary items and file custom properties that have been set.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRevisionTableAnnotation.GetAllCustomProperties`
- `IRevisionTableAnnotation.GetColumnCustomProperty`
- `IRevisionTableAnnotation.SetColumnCustomProperty`
