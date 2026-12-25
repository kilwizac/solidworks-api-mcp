---
type: method
interface: IRevisionTableAnnotation
member: GetAllCustomProperties
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetAllCustomProperties

Gets a list of available custom properties that can be used for a custom properties column in this revision table annotation.

## Signature

```csharp
System.Object GetAllCustomProperties()
```

## Return Value

Array of strings of available custom properties

## Remarks

This method only works for SOLIDWORKS documents created or saved in SOLIDWORKS 2005 or later.

The list of available custom properties includes all of the items in the revision table, which includes items from the file summary items and file custom properties that have been set.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRevisionTableAnnotation.GetColumnCustomProperty`
- `IRevisionTableAnnotation.IGetAllCustomProperties`
- `IRevisionTableAnnotation.SetColumnCustomProperty`
- `IRevisionTableAnnotation.GetAllCustomPropertiesCount`
