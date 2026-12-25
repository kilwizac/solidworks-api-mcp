---
type: method
interface: ILibraryFeatureData
member: GetReferences3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# ILibraryFeatureData.GetReferences3

Gets the references with respect to the specified scope.

## Signature

```csharp
System.Object GetReferences3(System.Int32 Scope, out System.Object RefType, out System.Object RefName)
```

## Parameters

- `Scope` (System.Int32): Reference scope as defined in swLibFeatureData_e
- `RefType` (System.Object): Array of reference types as defined by swSelectType_e
- `RefName` (System.Object): Array of reference names

## Return Value

Array of references

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.SetReferences`
- `ILibraryFeatureData.ISetReferences`
- `ILibraryFeatureData.IGetReferences3`
