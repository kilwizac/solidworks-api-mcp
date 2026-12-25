---
type: method
interface: IRevisionTableAnnotation
member: GetColumnCustomProperty
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetColumnCustomProperty

Gets the custom property used for the values in a specified user-defined column.

## Signature

```csharp
System.String GetColumnCustomProperty(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Column from which to get the custom property

## Return Value

Custom property used for the values in this user-defined column

## Remarks

This method returns a empty string if the column is not a user-defined column.

To get the list of custom properties, use IRevisonTableAnnotation::GetAllCustomProperties or IRevisionTableAnnotation::IGetAllCustomProperties. The list of available custom properties includes all of the items in the revision table, which includes items from the file summary items and file custom properties that have been set.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRevisionTableAnnotation.GetAllCustomPropertiesCount`
- `IRevisionTableAnnotation.SetColumnCustomProperty`
