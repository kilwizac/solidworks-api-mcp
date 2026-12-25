---
type: method
interface: IFeature
member: SetImportedFileName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [features, file-io]
---

# IFeature.SetImportedFileName

Sets the file name of an imported feature.

## Signature

```csharp
System.Boolean SetImportedFileName(System.String ImpName)
```

## Parameters

- `ImpName` (System.String): New filename of the imported feature

## Return Value

True if the filename was changed, false if not

## Remarks

This method applies only to imported features. To get the type of this feature, use IFeature::GetTypeName.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IFeature.GetImportedFileName`
