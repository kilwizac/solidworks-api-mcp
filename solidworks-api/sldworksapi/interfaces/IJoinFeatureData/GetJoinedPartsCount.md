---
type: method
interface: IJoinFeatureData
member: GetJoinedPartsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, parts]
---

# IJoinFeatureData.GetJoinedPartsCount

Gets the number of joined parts.

## Signature

```csharp
System.Int32 GetJoinedPartsCount()
```

## Return Value

Number of joined parts

## Remarks

Call this method before calling IJoinFeatureData::IGetJoinedParts to determine the size of the array.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Join Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_CSharp.htm)
- [Insert Join Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VBNET.htm)
- [Insert Join Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VB.htm)

## See Also

- `IJoinFeatureData.ISetJoinedParts`
- `IJoinFeatureData.JoinedParts`
