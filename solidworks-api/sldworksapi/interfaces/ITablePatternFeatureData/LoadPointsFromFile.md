---
type: method
interface: ITablePatternFeatureData
member: LoadPointsFromFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, file-io]
---

# ITablePatternFeatureData.LoadPointsFromFile

Loads the location points of the table-driven pattern from a *.sldptab file.

## Signature

```csharp
System.Boolean LoadPointsFromFile(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file with the table-driven pattern feature's point locations

## Return Value

True if the file loads successfully, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITablePatternFeatureData.SavePointsToFile`
