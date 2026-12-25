---
type: property
interface: ISwScene
member: EnvironmentSize
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.EnvironmentSize

Gets or sets the size of the high dynamic range imaging (HDRI) scene sphere that surrounds the model.

## Signature

```csharp
System.Double EnvironmentSize {get; set;}
```

## Return Value

Size of the HDRI scene sphere

## Remarks

This property is valid only if ISwScene::FlattenFloor is set to true.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.
