---
type: method
interface: IModelDoc2
member: IParameter
returns: Dimension
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IParameter

Gets the specified parameter.

## Signature

```csharp
Dimension IParameter(System.String StringIn)
```

## Parameters

- `StringIn` (System.String): Name of parameter (for example, "D1@Base-Revolve")

## Return Value

Dimension

## Remarks

Most parameters are dimensions.

The StringIn argument must be the fully qualified dimension name (for example, "D1@Base-Extrude") for this method. However, the full dimension name is not needed if you use IFeature::IParameter or IFeature::Parameter.

Some characters are recognized as special characters. The use of these characters in names or parts or features can cause this method to fail to return a dimension. These special characters are not recognized in names of parts or features:
- at sign (@)
- period (.)
- backslash (/)

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.Parameter`
- `IModelDoc2.SetParamValue`
