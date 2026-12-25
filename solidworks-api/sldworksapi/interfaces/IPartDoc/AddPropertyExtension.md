---
type: method
interface: IPartDoc
member: AddPropertyExtension
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.AddPropertyExtension

Adds a property extension to this part.

## Signature

```csharp
System.Int32 AddPropertyExtension(System.Object PropertyExtension)
```

## Parameters

- `PropertyExtension` (System.Object): Value of the property extension to add to this part (see Remarks)

## Return Value

Size of the array to which the property extension value is added

## Remarks

To use this method:
1. Declare the variable.
2. Assign the variable a value: float, integer, or string.
3. Call this method to add the value to the part.

The 1-based array is a first-in-last-out structured list, whose size is used by IPartDoc::GetPropertyExtension to access the property extension. See the examples in Example.

NOTE: SOLIDWORKS recommends that you use the IAttribute, IAttributeDef, and IParameter interfaces instead of this method. These interfaces provide more flexibility.

## Examples

- [Add and Get Property Extensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Get_Property_Extension_Example_CSharp.htm)
- [Add and Get Property Extensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Get_Property_Extension_Example_VBNET.htm)
- [Add and Get Property Extensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Get_Property_Extension_Example_VB.htm)

## See Also

- `IPartDoc.ResetPropertyExtension`
