---
type: method
interface: IRipFeatureData
member: GetDirection
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# IRipFeatureData.GetDirection

Gets the rip direction for the specified edge.

## Signature

```csharp
System.Int32 GetDirection(System.Object Edge)
```

## Parameters

- `Edge` (System.Object): Edge

## Return Value

Direction of the rip feature for the specified edge:
- 0 = this direction
- 1 = other direction
- 2 = both directions

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus SP1 and later

## Examples

- [IRipFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRipFeatureData.html)

## See Also

- `IRipFeatureData.SetDirection`
