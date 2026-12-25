---
type: method
interface: ISwColorContour1
member: Value
returns: System.Int32
docset: swpublished
deprecated: false
since_version: 2010 SP5
categories: [documents]
---

# ISwColorContour1.Value

Gets the value that is associated with the specified location on the model.

## Signature

```csharp
System.Int32 Value(System.Object face, System.Single vertex_x, System.Single vertex_y, System.Single vertex_z, System.Single normal_x, System.Single normal_y, System.Single normal_z, out System.Double Value)
```

## Parameters

- `face` (System.Object): Face to color
- `vertex_x` (System.Single): X coordinate of vertex to color
- `vertex_y` (System.Single): Y coordinate of vertex to color
- `vertex_z` (System.Single): Z coordinate of vertex to color
- `normal_x` (System.Single): X coordinate of normal to color
- `normal_y` (System.Single): Y coordinate of normal to color
- `normal_z` (System.Single): Z coordinate of normal to color
- `Value` (System.Double): Function of the specified face or coordinates of the model (see Remarks)

## Return Value

Not used

## Remarks

When you implement this method, you need to populate the Value output parameter. Value can be a function of the specified coordinates or the properties of the face. By default Value is the input parameter for ISwColorContour1::Color and ISwColorContour1::DisplayString.

In VB.NET implementations, you need to change the name of the Value output parameter to avoid a compiler error. When you change the name, use the same name for the input parameters of your ISwColorContour1::Color and ISwColorContour1::DisplayString implementations.

## Availability

SOLIDWORKS 2010 SP05, Revision Number 18.5 and SOLIDWORKS 2011 SP01, Revision Number 19.1

## Examples

- [Custom Colorize a Model Example (C#)](https://help.solidworks.com/2026/english/api/swpublishedapi/Custom_Colorize_a_Model_Example_CSharp.htm)
- [Custom Colorize a Model Example (VB.NET)](https://help.solidworks.com/2026/english/api/swpublishedapi/Custom_Colorize_a_Model_Example_VBNET.htm)
