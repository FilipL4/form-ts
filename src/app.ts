const input_oa = document.getElementById("input-oa") as HTMLInputElement;
const input_ob = document.getElementById("input-ob") as HTMLInputElement;
const input_oc = document.getElementById("input-oc") as HTMLInputElement;
const input_od = document.getElementById("input-od") as HTMLInputElement;
const btn_o = document.getElementById("btn-o") as HTMLButtonElement;
const result_o = document.getElementById("result-o") as HTMLParagraphElement;

const input_sa = document.getElementById("input-sa") as HTMLInputElement;
const input_sc = document.getElementById("input-sc") as HTMLInputElement;
const input_sv = document.getElementById("input-sv") as HTMLInputElement;
const btn_s = document.getElementById("btn-s") as HTMLButtonElement;
const result_s = document.getElementById("result-s") as HTMLParagraphElement;

interface VariablesPerimeter {
    side_a: number;
    side_b: number;
    side_c: number;
    side_d: number;
    result_perimeter: number;
}

interface VariablesArea {
    side_a: number;
    side_c: number;
    height: number;
    result_area: number;
}

function countPerimeter(a: number, b: number, c: number, d: number): number {return a + b + c + d;}

function countArea(a: number, c: number, v: number): number {return ((a+c)*v)/2}

btn_o?.addEventListener("click", () => {
    result_o.classList.remove("hidden");
    if (!input_oa.value || !input_ob.value || !input_oc.value || !input_od.value) {
        result_o.textContent = "Není dost informací na výpočet obvodu lichoběžníku."
    } else {
        const perimeterData: VariablesPerimeter = {
        side_a: Number(input_oa.value),
        side_b: Number(input_ob.value),
        side_c: Number(input_oc.value),
        side_d: Number(input_od.value),
        result_perimeter: 0
        };

        perimeterData.result_perimeter = countPerimeter(
            perimeterData.side_a,
            perimeterData.side_b,
            perimeterData.side_c,
            perimeterData.side_d
        );

        result_o.textContent = `Obvod: ${perimeterData.result_perimeter} cm`;
    }
});

btn_s?.addEventListener("click", () => {
    result_s.classList.remove("hidden");
    if (!input_sa.value || !input_sc.value || !input_sv.value) {
        result_s.textContent = "Není dost informací na výpočet obsahu lichoběžníku."
    } else {
        const areaData: VariablesArea = {
            side_a: Number(input_sa.value),
            side_c: Number(input_sc.value),
            height: Number(input_sv.value),
            result_area: 0
        };

        areaData.result_area = countArea(
            areaData.side_a,
            areaData.side_c,
            areaData.height
        );

        result_s.textContent = `Obsah: ${areaData.result_area} cm`;
    }
    
});
