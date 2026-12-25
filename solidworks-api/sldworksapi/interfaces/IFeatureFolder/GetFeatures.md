---
type: method
interface: IFeatureFolder
member: GetFeatures
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features]
---

# IFeatureFolder.GetFeatures

Gets the features in this feature folder.

## Signature

```csharp
System.Object GetFeatures()
```

## Return Value

Array of IFeature objects

## Remarks

Before calling this method, call IFeatureFolder::GetFeatureCount to get the size of the array returned by this method.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Contents of FeatureFolder (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Contents_of_FeatureFolder_Example_CSharp.htm)
- [Get Contents of FeatureFolder (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Contents_of_FeatureFolder_Example_VBNET.htm)
- [Get Contents of FeatureFolder (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Contents_of_FeatureFolder_Example_VB.htm)

## See Also

- `IFeatureFolder.IGetFeatures`
