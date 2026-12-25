---
type: method
interface: ITablePatternFeatureData
member: SavePointsToFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, file-io]
---

# ITablePatternFeatureData.SavePointsToFile

Saves the location of the table-driven pattern feature's points to a *.sldptab file.

## Signature

```csharp
System.Boolean SavePointsToFile(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to which to save the points

## Return Value

True if successful, false if not

## Remarks

Exported units, e.g. meters, of the document that owns the feature, and not necessarily those of the active document, are used when data is saved to a file.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITablePatternFeatureData.LoadPointsFromFile`
