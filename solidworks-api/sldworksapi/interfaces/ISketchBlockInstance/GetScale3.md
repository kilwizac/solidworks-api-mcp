---
type: method
interface: ISketchBlockInstance
member: GetScale3
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [sketches]
---

# ISketchBlockInstance.GetScale3

Gets the scale for this block instance.

## Signature

```csharp
System.Double GetScale3(System.Boolean Ignoreparentscale)
```

## Parameters

- `Ignoreparentscale` (System.Boolean): True to ignore the parent scale, false to not

## Return Value

Scale: 0.0000001 to 500000

## Remarks

Use ISketchBlockInstance::Scale2 to set the scale.

## Availability

SOLIDWORKS 2024 SP01, Revision Number 32.1
