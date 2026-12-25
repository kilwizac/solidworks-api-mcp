---
type: method
interface: ILibraryFeatureData
member: GetReferencesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.GetReferencesCount

Gets the number of references for the library feature.

## Signature

```csharp
System.Int32 GetReferencesCount()
```

## Return Value

Number of references

## Remarks

Call this method before calling ILibraryFeatureData::IGetReferences.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.GetReferences`
- `ILibraryFeatureData.ISetReferences`
- `ILibraryFeatureData.SetReferences`
