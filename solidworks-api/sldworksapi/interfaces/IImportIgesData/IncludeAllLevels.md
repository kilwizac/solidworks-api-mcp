---
type: property
interface: IImportIgesData
member: IncludeAllLevels
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io]
readonly: true
---

# IImportIgesData.IncludeAllLevels

Gets whether all levels (layers) are imported.

## Signature

```csharp
System.Boolean IncludeAllLevels {get;}
```

## Return Value

True to import all levels, false to not

## Remarks

If this property is false, then you can use IImportIgesData::IncludeOnlyLevels to find out which levels will be processed.

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## See Also

- `IImportIgesData.ProcessByLevel`
- `IImportIgesData.SetLevels`
