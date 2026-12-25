---
type: method
interface: IParameter
member: GetVectorVB
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [documents]
---

# IParameter.GetVectorVB

Extracts information of type vector from a parameter.

## Signature

```csharp
System.Object GetVectorVB()
```

## Return Value

Array of 3 values in the vector (see Remarks)

## Remarks

This method packs the data into a SafeArray in Visual Basic for Applications (VBA):

[ X,Y,Z ]

where:

| (double) X | x vector value stored on the parameter |
|---|---|
| (double) Y | y vector value stored on the parameter |
| (double) Z | z vector value stored on the parameter |

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## See Also

- `IParameter.GetVector`
- `IParameter.SetVector2`
