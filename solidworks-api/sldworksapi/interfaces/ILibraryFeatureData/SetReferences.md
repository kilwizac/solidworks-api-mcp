---
type: method
interface: ILibraryFeatureData
member: SetReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.SetReferences

Sets the references for the library feature.

## Signature

```csharp
void SetReferences(System.Object RefVar)
```

## Parameters

- `RefVar` (System.Object): Array of references

## Remarks

Some SolidWorks properties and methods, such as this method, have an input object that must be marshaled to an IDispatch object array because System.Object has replaced VARIANT in the .NET framework. When marshaling System.Object to an IDispatch object array, you must explicitly control the marshaling behavior by using the System.Runtime.InteropServices.DispatchWrapper class. See the VB.NET and C# examples in this Help topic and IDispatch Object Arrays as Input in .NET for more information.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Library Feature With References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_CSharp.htm)
- [Create Library Feature With References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_VBNET.htm)
- [Create Library Feature With References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_VB.htm)

## See Also

- `ILibraryFeatureData.GetReferences`
- `ILibraryFeatureData.GetReferencesCount`
- `ILibraryFeatureData.IGetReferences`
- `ILibraryFeatureData.ISetReferences`
