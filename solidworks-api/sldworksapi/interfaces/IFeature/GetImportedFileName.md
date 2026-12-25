---
type: method
interface: IFeature
member: GetImportedFileName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [features, file-io]
---

# IFeature.GetImportedFileName

Gets the file name from an imported feature.

## Signature

```csharp
System.String GetImportedFileName()
```

## Return Value

File name of the imported feature

## Remarks

This method applies only to imported features. All other features return an empty string. To get the type of this feature, use IFeature::GetTypeName.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IFeature.SetImportedFileName`
